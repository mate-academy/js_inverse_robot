'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const mobot = {};

  for (const prop in robot) {
    if (robot[prop] in mobot) {
      return null;
    }

    mobot[robot[prop]] = prop;
  };

  return mobot;
};

module.exports = inverseRobot;
