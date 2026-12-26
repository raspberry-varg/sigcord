import type { MessageComponentCallback } from './messageComponentCallback.js';
import type {
  MappedInteractionTypes,
  MessageActionRowComponentBuilder,
  OverflowMenuBuilder,
} from 'discord.js';

export type AllowedComponentBuilders = Exclude<
  MessageActionRowComponentBuilder,
  OverflowMenuBuilder
>;

type InteractionFromBuilder<
  Builder extends AllowedComponentBuilders,
  Cached extends boolean,
> = MappedInteractionTypes<Cached>[NonNullable<Builder['data']['type']>];

export interface ComponentDefinition<
  Builder extends AllowedComponentBuilders,
  Cached extends boolean = boolean,
> {
  /**
   * Custom identifier for this component. Populated with a randomly generated
   * identifier if none is provided.
   *
   * **Note:** This will be prepended with the ViewId of the view it was generated
   *   from.
   */
  id?: string;
  /**
   * The component builder to be displayed to the user. The `customId` will be
   * autopopulated.
   */
  component: Builder;
  /**
   * Called when the {@link component} receives a user interaction.
   */
  handler: MessageComponentCallback<InteractionFromBuilder<Builder, Cached>>;
}
